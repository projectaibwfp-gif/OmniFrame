import { HIGHSCORES_MAX_PAGE_SIZE } from '@shared/api-schemas';
import { APP_DISPLAY_NAME } from '@shared/runtime-config';
import { CHARACTER_LOOKUP_JOB_STATUSES } from './validation';
import { CharacterLookupJobErrorCode } from './character-lookup-jobs';

export const openApiDocument = {
  openapi: '3.0.3',
  info: {
    title: `${APP_DISPLAY_NAME} API`,
    version: '1.0.0',
    description: `Dokumentacja endpointow backendu ${APP_DISPLAY_NAME} (Next.js App Router).`,
  },
  servers: [{ url: '/', description: 'Current deployment' }],
  tags: [
    { name: 'Health' },
    { name: 'Auth' },
    { name: 'Users' },
    { name: 'Dashboard' },
    { name: 'Referrals' },
    { name: 'TibiaData' },
    { name: 'Cron' },
  ],
  components: {
    securitySchemes: {
      sessionCookie: {
        type: 'apiKey',
        in: 'cookie',
        name: 'omniframe.session',
      },
      cronToken: {
        type: 'http',
        scheme: 'bearer',
        description: 'CRON_AUTH_TOKEN',
      },
    },
    schemas: {
      ErrorResponse: {
        type: 'object',
        required: ['error'],
        properties: {
          error: {
            type: 'object',
            required: ['code', 'message'],
            properties: {
              code: { type: 'string' },
              message: { type: 'string' },
            },
          },
        },
      },
    },
    responses: {
      ApiError: {
        description: 'API error',
        content: {
          'application/json': {
            schema: { $ref: '#/components/schemas/ErrorResponse' },
          },
        },
      },
    },
  },
  paths: {
    '/api/openapi': {
      get: {
        tags: ['Health'],
        summary: 'Returns OpenAPI JSON specification for this backend.',
        responses: {
          200: { description: 'OpenAPI document' },
        },
      },
    },
    '/api/health': {
      get: {
        tags: ['Health'],
        summary: 'Checks API and database connection state.',
        responses: {
          200: { description: 'Service is healthy' },
          503: { description: 'Database unavailable' },
        },
      },
    },
    '/api/dashboard': {
      get: {
        tags: ['Dashboard'],
        summary: 'Returns dashboard metrics and recent activity (admin only).',
        security: [{ sessionCookie: [] }],
        responses: {
          200: { description: 'Dashboard payload' },
          401: { $ref: '#/components/responses/ApiError' },
          403: { $ref: '#/components/responses/ApiError' },
        },
      },
    },
    '/api/users': {
      get: {
        tags: ['Users'],
        summary: 'Returns paginated user list (admin only).',
        security: [{ sessionCookie: [] }],
        responses: {
          200: { description: 'Users payload' },
          401: { $ref: '#/components/responses/ApiError' },
          403: { $ref: '#/components/responses/ApiError' },
        },
      },
      post: {
        tags: ['Users'],
        summary: 'Manual Google user upsert, including role changes (admin only).',
        security: [{ sessionCookie: [] }],
        responses: {
          200: { description: 'User upserted' },
          400: { $ref: '#/components/responses/ApiError' },
          401: { $ref: '#/components/responses/ApiError' },
          403: { $ref: '#/components/responses/ApiError' },
        },
      },
    },
    '/api/users/{googleId}': {
      get: {
        tags: ['Users'],
        summary: 'Returns one user by Google ID (admin only).',
        security: [{ sessionCookie: [] }],
        parameters: [
          {
            name: 'googleId',
            in: 'path',
            required: true,
            schema: { type: 'string' },
          },
        ],
        responses: {
          200: { description: 'User payload' },
          400: { $ref: '#/components/responses/ApiError' },
          401: { $ref: '#/components/responses/ApiError' },
          403: { $ref: '#/components/responses/ApiError' },
          404: { $ref: '#/components/responses/ApiError' },
        },
      },
    },
    '/api/auth/state': {
      get: {
        tags: ['Auth'],
        summary: 'Returns login state token for Google auth flow.',
        responses: {
          200: { description: 'State generated' },
        },
      },
    },
    '/api/auth/google': {
      post: {
        tags: ['Auth'],
        summary: 'Verifies Google token and creates session cookies.',
        responses: {
          200: { description: 'Login successful' },
          401: { description: 'Token invalid' },
          403: { description: 'Invalid login state' },
        },
      },
    },
    '/api/auth/me': {
      get: {
        tags: ['Auth'],
        summary: 'Returns current session user.',
        security: [{ sessionCookie: [] }],
        responses: {
          200: { description: 'Session payload' },
          401: { description: 'Unauthorized' },
        },
      },
      patch: {
        tags: ['Auth'],
        summary: 'Updates current user profile data.',
        security: [{ sessionCookie: [] }],
        responses: {
          200: { description: 'Profile updated' },
          400: { $ref: '#/components/responses/ApiError' },
          401: { description: 'Unauthorized' },
        },
      },
    },
    '/api/auth/refresh': {
      post: {
        tags: ['Auth'],
        summary: 'Refreshes session cookies from refresh token.',
        responses: {
          200: { description: 'Session refreshed' },
          401: { description: 'Refresh failed or refresh token revoked' },
          503: { description: 'Session could not be checked, cookies are kept' },
        },
      },
    },
    '/api/auth/logout': {
      post: {
        tags: ['Auth'],
        summary: 'Revokes refresh tokens of the user on all devices and clears auth cookies.',
        responses: {
          200: { description: 'Session cleared' },
        },
      },
    },
    '/api/referrals/capture': {
      post: {
        tags: ['Referrals'],
        summary: 'Captures first referral code to cookie.',
        responses: {
          200: { description: 'Referral captured or skipped' },
        },
      },
    },
    '/api/boostable-bosses': {
      get: {
        tags: ['TibiaData'],
        summary: 'Returns boostable bosses snapshot from TibiaData.',
        responses: {
          200: { description: 'Bosses payload' },
        },
      },
    },
    '/api/creatures': {
      get: {
        tags: ['TibiaData'],
        summary: 'Returns boostable creatures snapshot from TibiaData.',
        responses: {
          200: { description: 'Creatures payload' },
        },
      },
    },
    '/api/news': {
      get: {
        tags: ['TibiaData'],
        summary: 'Returns latest Tibia news from TibiaData (cached for 15 minutes).',
        security: [{ sessionCookie: [] }],
        responses: {
          200: { description: 'News payload' },
          401: { $ref: '#/components/responses/ApiError' },
          502: { $ref: '#/components/responses/ApiError' },
        },
      },
    },
    '/api/character/{name}': {
      get: {
        tags: ['TibiaData'],
        summary: 'Returns TibiaData character details and lookup history.',
        parameters: [
          {
            name: 'name',
            in: 'path',
            required: true,
            schema: { type: 'string' },
          },
        ],
        responses: {
          200: { description: 'Character payload' },
          404: { description: 'Character not found' },
        },
      },
    },
    '/api/character-lookups': {
      post: {
        tags: ['TibiaData'],
        summary:
          'Queues a background character lookup or returns the active job for the same name.',
        security: [{ sessionCookie: [] }],
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                type: 'object',
                required: ['name'],
                properties: { name: { type: 'string' } },
              },
            },
          },
        },
        responses: {
          202: {
            description: 'Lookup job accepted',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  required: ['data'],
                  properties: {
                    data: {
                      type: 'object',
                      required: ['jobId', 'status'],
                      properties: {
                        jobId: { type: 'string', format: 'uuid' },
                        status: { type: 'string', enum: CHARACTER_LOOKUP_JOB_STATUSES },
                      },
                    },
                  },
                },
              },
            },
          },
          400: { $ref: '#/components/responses/ApiError' },
          401: { $ref: '#/components/responses/ApiError' },
          429: { $ref: '#/components/responses/ApiError' },
          500: { $ref: '#/components/responses/ApiError' },
        },
      },
    },
    '/api/character-lookups/{jobId}': {
      get: {
        tags: ['TibiaData'],
        summary: 'Returns the status of a character lookup job and its result once completed.',
        security: [{ sessionCookie: [] }],
        parameters: [
          {
            name: 'jobId',
            in: 'path',
            required: true,
            schema: { type: 'string', format: 'uuid' },
          },
        ],
        responses: {
          200: {
            description: 'Lookup job payload',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  required: ['data'],
                  properties: {
                    data: {
                      type: 'object',
                      required: ['jobId', 'status', 'createdAt', 'startedAt', 'finishedAt'],
                      properties: {
                        jobId: { type: 'string', format: 'uuid' },
                        status: { type: 'string', enum: CHARACTER_LOOKUP_JOB_STATUSES },
                        result: {
                          type: 'object',
                          description: 'Character lookup payload, present when completed.',
                        },
                        errorCode: {
                          type: 'string',
                          enum: Object.values(CharacterLookupJobErrorCode),
                          description: 'Machine-readable failure reason.',
                        },
                        error: { type: 'string', description: 'Readable failure reason.' },
                        createdAt: { type: 'string', format: 'date-time' },
                        startedAt: { type: 'string', format: 'date-time', nullable: true },
                        finishedAt: { type: 'string', format: 'date-time', nullable: true },
                      },
                    },
                  },
                },
              },
            },
          },
          400: { $ref: '#/components/responses/ApiError' },
          401: { $ref: '#/components/responses/ApiError' },
          404: { $ref: '#/components/responses/ApiError' },
          500: { $ref: '#/components/responses/ApiError' },
        },
      },
    },
    '/api/character/{name}/highscores-history': {
      get: {
        tags: ['TibiaData'],
        summary:
          'Returns highscores snapshots of one character from the retention window (newest first) and one experience value per older month.',
        parameters: [
          {
            name: 'name',
            in: 'path',
            required: true,
            schema: { type: 'string' },
          },
        ],
        responses: {
          200: { description: 'Character highscores history payload (data, total, monthly)' },
          400: { $ref: '#/components/responses/ApiError' },
          500: { $ref: '#/components/responses/ApiError' },
        },
      },
    },
    '/api/auth/me/main-character': {
      put: {
        tags: ['Auth'],
        summary: 'Links a TibiaData character to the current user as their main.',
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                type: 'object',
                required: ['name'],
                properties: { name: { type: 'string' } },
              },
            },
          },
        },
        responses: {
          200: { description: 'Updated current user with linked main character' },
          400: { description: 'Missing or invalid character name' },
          404: { description: 'Character not found in TibiaData' },
        },
      },
      delete: {
        tags: ['Auth'],
        summary: 'Unlinks the main character from the current user.',
        responses: {
          200: { description: 'Updated current user without main character' },
        },
      },
    },
    '/api/auth/me/main-character/refresh': {
      put: {
        tags: ['Auth'],
        summary: 'Re-fetches the linked main character from TibiaData and stores fresh data.',
        security: [{ sessionCookie: [] }],
        responses: {
          200: { description: 'Updated current user with refreshed main character' },
          400: { $ref: '#/components/responses/ApiError' },
          401: { $ref: '#/components/responses/ApiError' },
          404: { $ref: '#/components/responses/ApiError' },
          500: { $ref: '#/components/responses/ApiError' },
          502: { $ref: '#/components/responses/ApiError' },
        },
      },
    },
    '/api/auth/me/character-progress': {
      get: {
        tags: ['Auth'],
        summary: 'Returns progress statuses for the current user main character.',
        responses: {
          200: { description: 'Character progress list' },
        },
      },
      put: {
        tags: ['Auth'],
        summary: 'Stores one progress status for the current user main character.',
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                type: 'object',
                required: ['targetKind', 'targetName', 'status'],
                properties: {
                  targetKind: { type: 'string', enum: ['boss', 'creature'] },
                  targetName: { type: 'string' },
                  status: { type: 'string', enum: ['first-time', 'completed'] },
                },
              },
            },
          },
        },
        responses: {
          200: { description: 'Updated character progress entry' },
          400: { description: 'Missing main character or invalid payload' },
        },
      },
    },
    '/api/highscores-snapshots': {
      get: {
        tags: ['TibiaData'],
        summary: 'Returns highscores snapshots with pagination and filtering.',
        parameters: [
          { name: 'page', in: 'query', schema: { type: 'integer', minimum: 1 } },
          {
            name: 'pageSize',
            in: 'query',
            schema: { type: 'integer', minimum: 1, maximum: HIGHSCORES_MAX_PAGE_SIZE },
          },
          { name: 'world', in: 'query', schema: { type: 'string' } },
          { name: 'sortDir', in: 'query', schema: { type: 'string', enum: ['asc', 'desc'] } },
        ],
        responses: {
          200: { description: 'Highscores snapshots page' },
        },
      },
    },
    '/api/killstatistics/{world}': {
      get: {
        tags: ['TibiaData'],
        summary: 'Returns kill statistics for a selected world.',
        parameters: [
          {
            name: 'world',
            in: 'path',
            required: true,
            schema: { type: 'string' },
          },
        ],
        responses: {
          200: { description: 'Kill statistics payload' },
          404: { description: 'Kill statistics not found' },
        },
      },
    },
    '/api/fansites': {
      get: {
        tags: ['TibiaData'],
        summary: 'Returns promoted and supported fansites from TibiaData.',
        responses: {
          200: { description: 'Fansites payload' },
          401: { $ref: '#/components/responses/ApiError' },
          404: { $ref: '#/components/responses/ApiError' },
          502: { $ref: '#/components/responses/ApiError' },
        },
      },
    },
    '/api/guild/{name}': {
      get: {
        tags: ['TibiaData'],
        summary: 'Returns guild details by name from TibiaData.',
        parameters: [
          {
            name: 'name',
            in: 'path',
            required: true,
            schema: { type: 'string' },
          },
        ],
        responses: {
          200: { description: 'Guild payload' },
          400: { $ref: '#/components/responses/ApiError' },
          401: { $ref: '#/components/responses/ApiError' },
          404: { $ref: '#/components/responses/ApiError' },
          502: { $ref: '#/components/responses/ApiError' },
        },
      },
    },
    '/api/guilds/{world}': {
      get: {
        tags: ['TibiaData'],
        summary: 'Returns active and forming guilds for a world from TibiaData.',
        parameters: [
          {
            name: 'world',
            in: 'path',
            required: true,
            schema: { type: 'string' },
          },
        ],
        responses: {
          200: { description: 'Guilds overview payload' },
          400: { $ref: '#/components/responses/ApiError' },
          401: { $ref: '#/components/responses/ApiError' },
          404: { $ref: '#/components/responses/ApiError' },
          502: { $ref: '#/components/responses/ApiError' },
        },
      },
    },
    '/api/house/{world}/{houseId}': {
      get: {
        tags: ['TibiaData'],
        summary: 'Returns house details by world and house id from TibiaData.',
        parameters: [
          {
            name: 'world',
            in: 'path',
            required: true,
            schema: { type: 'string' },
          },
          {
            name: 'houseId',
            in: 'path',
            required: true,
            schema: { type: 'integer', minimum: 1 },
          },
        ],
        responses: {
          200: { description: 'House payload' },
          400: { $ref: '#/components/responses/ApiError' },
          401: { $ref: '#/components/responses/ApiError' },
          404: { $ref: '#/components/responses/ApiError' },
          502: { $ref: '#/components/responses/ApiError' },
        },
      },
    },
    '/api/houses/{world}/{town}': {
      get: {
        tags: ['TibiaData'],
        summary: 'Returns houses and guildhalls for a town from TibiaData.',
        parameters: [
          {
            name: 'world',
            in: 'path',
            required: true,
            schema: { type: 'string' },
          },
          {
            name: 'town',
            in: 'path',
            required: true,
            schema: { type: 'string' },
          },
        ],
        responses: {
          200: { description: 'Houses overview payload' },
          400: { $ref: '#/components/responses/ApiError' },
          401: { $ref: '#/components/responses/ApiError' },
          404: { $ref: '#/components/responses/ApiError' },
          502: { $ref: '#/components/responses/ApiError' },
        },
      },
    },
    '/api/spell/{spellId}': {
      get: {
        tags: ['TibiaData'],
        summary: 'Returns spell details by spell id from TibiaData.',
        parameters: [
          {
            name: 'spellId',
            in: 'path',
            required: true,
            schema: { type: 'string' },
          },
        ],
        responses: {
          200: { description: 'Spell payload' },
          400: { $ref: '#/components/responses/ApiError' },
          401: { $ref: '#/components/responses/ApiError' },
          404: { $ref: '#/components/responses/ApiError' },
          502: { $ref: '#/components/responses/ApiError' },
        },
      },
    },
    '/api/spells': {
      get: {
        tags: ['TibiaData'],
        summary: 'Returns the full spell list from TibiaData.',
        responses: {
          200: { description: 'Spells overview payload' },
          401: { $ref: '#/components/responses/ApiError' },
          404: { $ref: '#/components/responses/ApiError' },
          502: { $ref: '#/components/responses/ApiError' },
        },
      },
    },
    '/api/world/{name}': {
      get: {
        tags: ['TibiaData'],
        summary: 'Returns world details including online players from TibiaData.',
        parameters: [
          {
            name: 'name',
            in: 'path',
            required: true,
            schema: { type: 'string' },
          },
        ],
        responses: {
          200: { description: 'World payload' },
          400: { $ref: '#/components/responses/ApiError' },
          401: { $ref: '#/components/responses/ApiError' },
          404: { $ref: '#/components/responses/ApiError' },
          502: { $ref: '#/components/responses/ApiError' },
        },
      },
    },
    '/api/worlds': {
      get: {
        tags: ['TibiaData'],
        summary: 'Returns all regular and tournament worlds from TibiaData.',
        responses: {
          200: { description: 'Worlds overview payload' },
          401: { $ref: '#/components/responses/ApiError' },
          404: { $ref: '#/components/responses/ApiError' },
          502: { $ref: '#/components/responses/ApiError' },
        },
      },
    },
    '/api/cron/highscores': {
      get: {
        tags: ['Cron'],
        summary: 'Lists worlds configured in CRON_WORLDS.',
        security: [{ cronToken: [] }],
        responses: {
          200: { description: 'Configured worlds' },
          401: { $ref: '#/components/responses/ApiError' },
        },
      },
      post: {
        tags: ['Cron'],
        summary: 'Runs highscores ingestion for one world or all configured worlds.',
        security: [{ cronToken: [] }],
        parameters: [
          {
            name: 'world',
            in: 'query',
            required: false,
            schema: { type: 'string' },
            description: 'World from CRON_WORLDS; omitted means every configured world.',
          },
        ],
        responses: {
          200: { description: 'Cron ingestion completed' },
          400: { $ref: '#/components/responses/ApiError' },
          401: { $ref: '#/components/responses/ApiError' },
        },
      },
    },
    '/api/cron/character-lookups': {
      post: {
        tags: ['Cron'],
        summary:
          'Processes a batch of pending and stuck character lookup jobs and returns their stats.',
        security: [{ cronToken: [] }],
        responses: {
          200: {
            description: 'Batch processed (expired, claimed, completed, cached, retried, failed)',
          },
          401: { $ref: '#/components/responses/ApiError' },
          500: { $ref: '#/components/responses/ApiError' },
        },
      },
    },
  },
} as const;
